import { OpenFeature } from "@openfeature/server-sdk";

import { FlagdProvider } from "@openfeature/flagd-provider";

const FLAG = "SIGN_UP_PAGE";
const CONTEXT = {
    user: "bw3sley",
    group: "bw3sley-organization",
}

const provider = new FlagdProvider({
    host: "localhost",
    port: 8013,
})

async function bootstrap() {
    await OpenFeature.setProvider(provider);

    const client = await OpenFeature.getClient();

    const flag = await client.getBooleanDetails(FLAG, false, CONTEXT);
    const details = await client.getDetails(FLAG, false, CONTEXT);

    console.log(`Feature flag is ${flag ? "enabled" : "disabled"}.`);
    console.log(`Feature flag details: ${JSON.stringify(details)}`);
}

bootstrap();