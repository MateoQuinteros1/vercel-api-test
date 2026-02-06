import micro from "micro-method-router";

export default micro({
  patch(req, res) {
    res.status(200).json({
      message: "Endpoint Adress",
    });
  },
});
