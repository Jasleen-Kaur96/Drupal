import { Client, fetchExchange } from "@urql/core";
import { getToken } from "./auth";

export const getClient = async () => {
  const url = process.env.DRUPAL_GRAPHQL_URI ?? "";
  const auth = {
    uri: process.env.DRUPAL_AUTH_URI ?? "",
    clientId: process.env.DRUPAL_CLIENT_ID ?? "",
    clientSecret: process.env.DRUPAL_CLIENT_SECRET ?? "",
  };
  const { uri, clientId, clientSecret } = auth;
  const token = await getToken({ uri, clientId, clientSecret });

  return new Client({
    url,
    preferGetMethod: false,
    fetchOptions: () => ({
      headers: {
        Authorization: token,
      },
    }),
    exchanges: [fetchExchange],
  });
};
