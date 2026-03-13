import {getRequestConfig} from "next-intl/server";

import messages from "../messages/hu.json";

export default getRequestConfig(async () => {
  return {
    locale: "hu",
    messages
  };
});
