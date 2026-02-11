import { NextApiRequest, NextApiResponse } from "next";
import { airTable } from "../../lib/airtable";
import { client } from "../../lib/algolia";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  airTable("Furniture")
    .select({
      view: "All furniture",
      pageSize: 10,
    })
    .eachPage(async (records, fetchNextPage) => {
      const formatedRecords = records.map((record) => ({
        objectID: record.id,
        ...record.fields,
      }));
      await client.saveObjects({
        indexName: process.env.ALGOLIA_INDEX_NAME,
        objects: formatedRecords,
      });
      fetchNextPage();
    })
    .then(() => {
      res.status(200).json({ message: "Sync completed" });
    })
    .catch((error) => {
      res.status(500).json({ error });
    });
}
