import { NextApiRequest, NextApiResponse } from "next";
import { client, indexName } from "../../../lib/algolia";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const { limit, offset, query } = req.query;
  const { results } = await client.search({
    requests: [
      {
        indexName,
        query: query as string,
        offset: Number(offset) || 0,
        length: Number(limit) || 10,
      },
    ],
  });
  res.status(200).send(results);
}
