import micro from "micro-method-router";

export default micro({
  get(req, res) {
    res.status(200).json({
      message: "Endpoint Products/productId",
      id: req.query.productId,
    });
  },
});
