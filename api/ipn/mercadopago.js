import micro from "micro-method-router";

export default micro({
  post(req, res) {
    res.status(200).json({ message: "Enpoint Ipn Mercadopago" });
  },
});
