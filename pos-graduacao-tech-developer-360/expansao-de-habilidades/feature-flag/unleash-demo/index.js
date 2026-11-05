import { initialize } from "unleash-client";

const FLAG = "LOGIN_PAGE";

const unleash = await initialize({
    url: "http://localhost:4242/api",
    appName: "unleash-demo",
    customHeaders: {
        Authorization: process.env.UNLEASH_API_KEY,
    }
})

function verifyToggles() {
    const isFeatureEnabled = unleash.isEnabled(FLAG, {
        groupId: "bw3sley-organization",
    });

    if (isFeatureEnabled) {
        const variant = unleash.getVariant(FLAG, {
            groupId: "bw3sley-organization",
        });

        if (variant.enabled) {
            console.log(`Variant: ${variant.name} - Payload: ${variant.payload?.value}`);
        }

        else {
            console.log("No variant is enabled for this feature flag.");
        }
    }

    else {
        console.log("Feature flag is disabled.");
    }
    
    setInterval(verifyToggles, 3_000);
}

unleash.on("ready", verifyToggles);