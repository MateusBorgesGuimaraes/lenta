export function brewGuide(roast: number) {
  const temp = `${roast <= 2 ? 94 : roast === 3 ? 92 : 90} °C`;

  return [
    {
      method: "Coador",
      ratio: "15 g para 250 ml",
      temp,
      time: "2min30",
      tip: "Moagem média. Faça um pré-molhamento de 30 segundos.",
    },
    {
      method: "Prensa francesa",
      ratio: "18 g para 300 ml",
      temp,
      time: "4 minutos",
      tip: "Moagem grossa. Mexa uma vez e pressione devagar.",
    },
    {
      method: "Espresso",
      ratio: "18 g para 36 g de bebida",
      temp,
      time: "25 a 30 s",
      tip: "Moagem fina. Ajuste a moagem pela doçura da xícara.",
    },
  ];
}
