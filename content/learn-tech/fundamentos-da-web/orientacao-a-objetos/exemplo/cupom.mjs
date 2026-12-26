// A regra do desconto mora num lugar só. Mudar as faixas não mexe em mais nada.
export class Cupom {
  static FAIXAS = [
    { apartir: 100_000, desconto: 15 },
    { apartir: 50_000, desconto: 10 },
    { apartir: 0, desconto: 0 },
  ];
  descontoPara(centavos) {
    return Cupom.FAIXAS.find((f) => centavos >= f.apartir).desconto;
  }
}
