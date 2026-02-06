import micro from "micro-method-router";

export default micro({
  post(req, res) {
    const { productId } = req.query;
    res.status(200).json({ message: "Endpoint Order", productId });
  },
});
