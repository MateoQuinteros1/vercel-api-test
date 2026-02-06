import { NextApiRequest, NextApiResponse } from "next";
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const name: string = "Nombre";
  res.status(200).json({
    body: req.body,
    query: req.query,
    cookies: req.cookies,
    name,
  });
}
