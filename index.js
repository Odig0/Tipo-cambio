import fetch from "node-fetch";

export async function p2pPrice(req, res) {
  try {
    const fiat = (req.query.fiat || "BOB").toUpperCase();

    const response = await fetch(
      "https://p2p.binance.com/bapi/c2c/v2/friendly/c2c/adv/search",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0"
        },
        body: JSON.stringify({
          asset: "USDT",
          fiat: fiat,
          tradeType: "BUY",
          merchantCheck: false,
          page: 1,
          rows: 1,
          payTypes: []
        })
      }
    );

    const data = await response.json();

    if (!data.data || data.data.length === 0) {
      return res.status(404).json({ error: `No hay ofertas P2P para ${fiat}` });
    }

    const precio = parseFloat(data.data[0].adv.price);

    res.json({
      moneda: "USD",
      nombre: "Buildathon P2P",
      tipoDeCambio: precio,
      fiat: fiat,
      fechaActualizacion: new Date().toISOString()
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "No se pudo obtener el precio P2P" });
  }
}
