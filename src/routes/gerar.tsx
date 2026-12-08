import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2, FileDown, ArrowLeft, Calculator } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { formatCep, formatCpfCnpj, formatRgIe, formatTelefone } from "@/lib/input-masks";
import { cn } from "@/lib/utils";

// ── Schema ───────────────────────────────────────────────────────────
const itemSchema = z.object({
  descricao: z.string().min(1, "Obrigatório"),
  quantidade: z.coerce.number().min(0.01, "Min 0.01"),
  valorUnitario: z.coerce.number().min(0, "Min 0"),
});

const formSchema = z.object({
  numeroOrcamento: z.string().min(1, "Obrigatório"),
  dataEmissao: z.string().min(1, "Obrigatório"),
  validoAte: z.string().min(1, "Obrigatório"),

  // Cliente
  clienteNome: z.string().min(1, "Obrigatório"),
  clienteTelefone: z.string().optional(),
  clienteEmail: z.string().optional(),
  clienteCpfCnpj: z.string().optional(),
  clienteRgIe: z.string().optional(),
  clienteEndereco: z.string().optional(),
  clienteBairro: z.string().optional(),
  clienteCidade: z.string().optional(),
  clienteEstado: z.string().optional(),
  clienteCep: z.string().optional(),

  // Itens
  itens: z.array(itemSchema).min(1, "Adicione pelo menos 1 item"),

  // Totais
  desconto: z.coerce.number().min(0).default(0),
  acrescimo: z.coerce.number().min(0).default(0),
  observacoes: z.string().optional(),
});

type FormInput = z.input<typeof formSchema>;
type FormData = z.output<typeof formSchema>;
type ItemFormData = z.infer<typeof itemSchema>;

// ── Company defaults ─────────────────────────────────────────────────
const COMPANY = {
  razaoSocial: "Dall' Candido Construtora LTDA",
  cnpj: "63.018.257/0001-90",
  endereco: "Rua dos Pandas, 264 — Cidade Alta, Forquilhinha, SC",
  telefone: "(47) 9709-0562",
  email: "contato@dallcandido.com.br",
  site: "www.dallcandido.com.br",
};

const formControlClasses =
  "w-full rounded-lg border border-zinc-600 bg-zinc-950 px-3 py-2 text-sm text-zinc-50 caret-zinc-100 placeholder:text-zinc-400 [color-scheme:dark] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/60 disabled:cursor-not-allowed disabled:opacity-60";

// ── Route ────────────────────────────────────────────────────────────
export const Route = createFileRoute("/gerar")({
  component: GerarOrcamento,
});

function GerarOrcamento() {
  const form = useForm<FormInput, unknown, FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      numeroOrcamento: "0001",
      dataEmissao: new Date().toISOString().slice(0, 10),
      validoAte: "",
      clienteNome: "",
      clienteTelefone: "",
      clienteEmail: "",
      clienteCpfCnpj: "",
      clienteRgIe: "",
      clienteEndereco: "",
      clienteBairro: "",
      clienteCidade: "",
      clienteEstado: "",
      clienteCep: "",
      itens: [{ descricao: "", quantidade: 1, valorUnitario: 0 }],
      desconto: 0,
      acrescimo: 0,
      observacoes: "",
    },
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    formState: { errors },
  } = form;

  const registerWithMask = (
    name: "clienteTelefone" | "clienteCpfCnpj" | "clienteRgIe" | "clienteCep",
    mask: (value: string) => string,
  ) => {
    const registration = register(name);

    return {
      ...registration,
      onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
        event.target.value = mask(event.target.value);
        void registration.onChange(event);
      },
    };
  };
  const itens = watch("itens");
  const logoRef = useRef<HTMLImageElement | null>(null);

  const logoDataUrl = useRef<string | null>(null);

  // Load logo as base64
  if (!logoDataUrl.current) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      logoDataUrl.current = canvas.toDataURL("image/png");
    };
    img.src = "/logo-square.png";
  }

  // ── Calculations ──────────────────────────────────────────────────
  const subtotal = itens.reduce(
    (acc, item) => acc + (item.quantidade || 0) * (item.valorUnitario || 0),
    0,
  );
  const desconto = watch("desconto") || 0;
  const acrescimo = watch("acrescimo") || 0;
  const total = subtotal - desconto + acrescimo;

  const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  // ── Item helpers ──────────────────────────────────────────────────
  const addItem = () => {
    const current = getValues("itens");
    setValue("itens", [...current, { descricao: "", quantidade: 1, valorUnitario: 0 }]);
  };

  const removeItem = (idx: number) => {
    const current = getValues("itens");
    if (current.length <= 1) return;
    setValue(
      "itens",
      current.filter((_, i) => i !== idx),
    );
  };

  // ── PDF Generation ────────────────────────────────────────────────
  const generatePdf = (data: FormData) => {
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const W = 210;
    const M = 15; // margin
    const CW = W - 2 * M; // content width
    let y = M;

    // Helper: add page if needed
    const checkPage = (needed: number) => {
      if (y + needed > 297 - M) {
        doc.addPage();
        y = M;
      }
    };

    // ── Header ───────────────────────────────────────────────────────
    // Logo
    if (logoDataUrl.current) {
      try {
        doc.addImage(logoDataUrl.current, "PNG", M, y, 25, 25);
      } catch {
        /* ignore */
      }
    }

    // Company info
    const infoX = M + 30;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(COMPANY.razaoSocial, infoX, y + 5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(`CNPJ: ${COMPANY.cnpj}`, infoX, y + 10);
    doc.text(COMPANY.endereco, infoX, y + 14);
    doc.text(`Tel: ${COMPANY.telefone} | E-mail: ${COMPANY.email}`, infoX, y + 18);
    doc.text(COMPANY.site, infoX, y + 22);

    y += 30;

    // ── Document info ────────────────────────────────────────────────
    doc.setFillColor(245, 245, 245);
    doc.roundedRect(M, y, CW, 10, 1, 1, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text(`Nº ${data.numeroOrcamento}`, M + 4, y + 6.5);
    doc.text(`Emissão: ${formatDatePt(data.dataEmissao)}`, M + 50, y + 6.5);
    doc.text(`Válido até: ${formatDatePt(data.validoAte)}`, M + 110, y + 6.5);
    y += 16;

    // ── Client section ───────────────────────────────────────────────
    doc.setFillColor(220, 220, 220);
    doc.roundedRect(M, y, CW, 8, 1, 1, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text("DADOS DO CLIENTE", M + 4, y + 5.5);
    y += 12;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    const clientFields: [string, string][] = [
      ["Nome", data.clienteNome],
      ["Telefone", data.clienteTelefone || "—"],
      ["E-mail", data.clienteEmail || "—"],
      ["CPF/CNPJ", data.clienteCpfCnpj || "—"],
      ["RG/IE", data.clienteRgIe || "—"],
      ["Endereço", data.clienteEndereco || "—"],
      ["Bairro", data.clienteBairro || "—"],
      ["Cidade", data.clienteCidade || "—"],
      ["Estado", data.clienteEstado || "—"],
      ["CEP", data.clienteCep || "—"],
    ];

    // Draw in two columns
    const colW = CW / 2;
    for (let i = 0; i < clientFields.length; i++) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = M + col * colW;
      const yPos = y + row * 5;
      doc.setFont("helvetica", "bold");
      doc.text(`${clientFields[i][0]}: `, x, yPos);
      doc.setFont("helvetica", "normal");
      doc.text(clientFields[i][1], x + 22, yPos);
    }
    y += Math.ceil(clientFields.length / 2) * 5 + 6;

    // ── Items table ──────────────────────────────────────────────────
    doc.setFillColor(220, 220, 220);
    doc.roundedRect(M, y, CW, 8, 1, 1, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text("ITENS DO ORÇAMENTO", M + 4, y + 5.5);
    y += 10;

    const tableData = data.itens.map((item, i) => [
      String(i + 1),
      item.descricao,
      String(item.quantidade),
      fmt(item.valorUnitario),
      fmt(item.quantidade * item.valorUnitario),
    ]);

    autoTable(doc, {
      startY: y,
      head: [["#", "Descrição", "Qtd.", "Valor Unit.", "Subtotal"]],
      body: tableData,
      margin: { left: M, right: M },
      styles: { fontSize: 8, cellPadding: 2, lineColor: [0, 0, 0], lineWidth: 0.3 },
      headStyles: { fillColor: [50, 50, 50], textColor: 255, fontStyle: "bold" },
      columnStyles: {
        0: { halign: "center", cellWidth: 10 },
        2: { halign: "center", cellWidth: 15 },
        3: { halign: "right", cellWidth: 30 },
        4: { halign: "right", cellWidth: 30 },
      },
      alternateRowStyles: { fillColor: [250, 250, 250] },
    });

    y = (doc as jsPDF & { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 8;

    // ── Totals ───────────────────────────────────────────────────────
    checkPage(40);
    const totalsX = M + CW - 70;
    const totalsLabelX = totalsX;
    const totalsValueX = M + CW;

    doc.setFontSize(9);

    const drawTotalLine = (label: string, value: string, bold = false) => {
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.text(label, totalsLabelX, y);
      doc.text(value, totalsValueX, y, { align: "right" });
      y += 5;
    };

    drawTotalLine("Subtotal:", fmt(subtotal));
    if (desconto > 0) drawTotalLine("Desconto:", `- ${fmt(desconto)}`);
    if (acrescimo > 0) drawTotalLine("Acréscimo:", `+ ${fmt(acrescimo)}`);

    // Separator line
    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.5);
    doc.line(totalsLabelX, y, M + CW, y);
    y += 4;

    // Total
    doc.setFillColor(50, 50, 50);
    doc.roundedRect(totalsLabelX - 2, y - 4, CW - (CW - 70) + 4, 10, 1, 1, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("TOTAL:", totalsLabelX + 2, y + 3);
    doc.text(fmt(total), totalsValueX - 2, y + 3, { align: "right" });
    doc.setTextColor(0, 0, 0);
    y += 14;

    // ── Observations ─────────────────────────────────────────────────
    if (data.observacoes && data.observacoes.trim()) {
      checkPage(30);
      doc.setFillColor(220, 220, 220);
      doc.roundedRect(M, y, CW, 8, 1, 1, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.text("OBSERVAÇÕES", M + 4, y + 5.5);
      y += 12;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      const splitObs = doc.splitTextToSize(data.observacoes, CW - 4);
      doc.text(splitObs, M + 2, y);
      y += splitObs.length * 4 + 6;
    }

    // ── Footer ───────────────────────────────────────────────────────
    const footerY = 297 - M - 8;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(120, 120, 120);
    doc.text(`${COMPANY.razaoSocial} | CNPJ: ${COMPANY.cnpj} | ${COMPANY.site}`, W / 2, footerY, {
      align: "center",
    });
    doc.text(
      `Este orçamento não substitui contrato formal. Validade: ${formatDatePt(data.validoAte)}`,
      W / 2,
      footerY + 4,
      { align: "center" },
    );
    doc.setTextColor(0, 0, 0);

    // Save
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
    doc.save(`orcamento-${timestamp}.pdf`);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-zinc-300 hover:text-zinc-50 transition text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </a>
            <div className="w-px h-6 bg-zinc-700" />
            <div className="flex items-center gap-2">
              <img
                src="/logo-square.png"
                alt="Dall' Candido Construtora"
                width={480}
                height={347}
                className="h-8 w-auto"
              />
              <h1 className="text-sm font-semibold">Gerar Orçamento</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <form onSubmit={handleSubmit(generatePdf)} className="space-y-8">
          {/* ── Document info ────────────────────────────────────────── */}
          <Section title="Dados do Documento" icon={<Calculator className="w-4 h-4" />}>
            <div className="grid sm:grid-cols-3 gap-4">
              <Field label="Nº Orçamento *" error={errors.numeroOrcamento?.message}>
                <Input {...register("numeroOrcamento")} placeholder="Ex: 001/2025" />
              </Field>
              <Field label="Data de Emissão *" error={errors.dataEmissao?.message}>
                <Input {...register("dataEmissao")} type="date" />
              </Field>
              <Field label="Válido até *" error={errors.validoAte?.message}>
                <Input {...register("validoAte")} type="date" />
              </Field>
            </div>
          </Section>

          {/* ── Client ──────────────────────────────────────────────── */}
          <Section title="Dados do Cliente">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Nome *" error={errors.clienteNome?.message}>
                <Input {...register("clienteNome")} placeholder="Nome completo" />
              </Field>
              <Field label="Telefone" error={errors.clienteTelefone?.message}>
                <Input
                  {...registerWithMask("clienteTelefone", formatTelefone)}
                  inputMode="tel"
                  placeholder="(00) 00000-0000"
                />
              </Field>
              <Field label="E-mail" error={errors.clienteEmail?.message}>
                <Input {...register("clienteEmail")} type="email" placeholder="email@exemplo.com" />
              </Field>
              <Field label="CPF/CNPJ" error={errors.clienteCpfCnpj?.message}>
                <Input
                  {...registerWithMask("clienteCpfCnpj", formatCpfCnpj)}
                  inputMode="numeric"
                  placeholder="000.000.000-00 ou 00.000.000/0000-00"
                />
              </Field>
              <Field label="RG/IE" error={errors.clienteRgIe?.message}>
                <Input
                  {...registerWithMask("clienteRgIe", formatRgIe)}
                  placeholder="00.000.000-0"
                />
              </Field>
              <Field label="Endereço" error={errors.clienteEndereco?.message}>
                <Input {...register("clienteEndereco")} placeholder="Rua, número" />
              </Field>
              <Field label="Bairro" error={errors.clienteBairro?.message}>
                <Input {...register("clienteBairro")} />
              </Field>
              <Field label="Cidade" error={errors.clienteCidade?.message}>
                <Input {...register("clienteCidade")} />
              </Field>
              <Field label="Estado" error={errors.clienteEstado?.message}>
                <Input {...register("clienteEstado")} placeholder="UF" maxLength={2} />
              </Field>
              <Field label="CEP" error={errors.clienteCep?.message}>
                <Input
                  {...registerWithMask("clienteCep", formatCep)}
                  inputMode="numeric"
                  placeholder="00000-000"
                />
              </Field>
            </div>
          </Section>

          {/* ── Items ───────────────────────────────────────────────── */}
          <Section title="Itens do Orçamento">
            <div className="space-y-3">
              {/* Header row */}
              <div className="hidden sm:grid grid-cols-[40px_1fr_80px_100px_100px_40px] gap-3 px-3 text-xs font-semibold text-zinc-300">
                <span>#</span>
                <span>Produto / Serviço</span>
                <span className="text-center">Quant.</span>
                <span className="text-right">Valor Unit. (R$)</span>
                <span className="text-right">Subtotal</span>
                <span />
              </div>

              {itens.map((_item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-[40px_1fr_80px_100px_100px_40px] gap-3 items-center p-3 rounded-lg border border-zinc-700 bg-zinc-950/70"
                >
                  <span className="text-sm font-bold text-zinc-400 hidden sm:block text-center">
                    {idx + 1}
                  </span>
                  <Input
                    {...register(`itens.${idx}.descricao` as const)}
                    placeholder="Descrição do item"
                  />
                  <Input
                    {...register(`itens.${idx}.quantidade` as const)}
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0"
                    className="text-center"
                  />
                  <Input
                    {...register(`itens.${idx}.valorUnitario` as const)}
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0,00"
                    className="text-right"
                  />
                  <div className="text-right text-sm font-medium tabular-nums">
                    {fmt((itens[idx]?.quantidade || 0) * (itens[idx]?.valorUnitario || 0))}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(idx)}
                    disabled={itens.length <= 1}
                    className="w-8 h-8 rounded-md flex items-center justify-center text-zinc-400 hover:text-red-400 hover:bg-red-950/40 transition disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}

              {errors.itens && <p className="text-sm text-destructive">{errors.itens.message}</p>}

              <button
                type="button"
                onClick={addItem}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-dashed border-zinc-600 text-sm text-zinc-300 hover:text-zinc-50 hover:border-primary transition"
              >
                <Plus className="w-4 h-4" />
                Adicionar item
              </button>
            </div>
          </Section>

          {/* ── Totals ──────────────────────────────────────────────── */}
          <Section title="Totais">
            <div className="grid sm:grid-cols-3 gap-4">
              <Field label="Desconto (R$)">
                <Input
                  {...register("desconto")}
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0,00"
                />
              </Field>
              <Field label="Acréscimo (R$)">
                <Input
                  {...register("acrescimo")}
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0,00"
                />
              </Field>
              <div className="flex flex-col justify-end">
                <div className="p-4 rounded-xl border-2 border-primary/80 bg-primary/10">
                  <p className="text-xs text-zinc-300 mb-1">Total</p>
                  <p className="text-2xl font-bold text-red-400 tabular-nums">{fmt(total)}</p>
                </div>
              </div>
            </div>
          </Section>

          {/* ── Observations ────────────────────────────────────────── */}
          <Section title="Observações">
            <textarea
              {...register("observacoes")}
              rows={4}
              placeholder="Condições de pagamento, prazo de entrega, garantias, observações gerais..."
              className={cn(formControlClasses, "px-4 py-3 resize-y")}
            />
          </Section>

          {/* ── Submit ──────────────────────────────────────────────── */}
          <div className="flex justify-end pb-10">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md font-semibold text-white bg-red-700 shadow-lg shadow-red-950/40 transition hover:scale-[1.02] hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 focus:ring-offset-zinc-950"
            >
              <FileDown className="w-5 h-5" />
              Gerar PDF
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

// ── Helpers ────────────────────────────────────────────────────────────

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-2xl border border-zinc-700 bg-zinc-900 p-6 space-y-4"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <h2 className="text-lg font-semibold flex items-center gap-2">
        {icon}
        {title}
      </h2>
      {children}
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-zinc-200">{label}</label>
      {children}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

const Input = ({ className = "", ...props }: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input className={cn(formControlClasses, className)} {...props} />
);

function formatDatePt(dateStr: string): string {
  if (!dateStr) return "—";
  const [y, m, d] = dateStr.split("-");
  return `${d}/${m}/${y}`;
}
