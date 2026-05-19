import { UAParser } from "ua-parser-js";

export const getDeviceInfo = () => {
    if(typeof window === "undefined")
        return null;

    const parser = new UAParser();
    const result = parser.getResult();

    const browser = result.browser.name || "Unknown Browser";
    const browserVersion = result.browser.version || "";

    const os = result.os.name || "Unknown OS";
    const osVersion = result.os.version || "";

    const deviceType = result.device.type || "desktop";
    const deviceName = deviceType === 'mobile' ? `${browser} on ${os}` : `${browser} on ${os}`;

    return {
        deviceName,
        browser,
        browserVersion,
        os,
        osVersion,
        deviceType,
        userAgent: navigator.userAgent,
    }
}