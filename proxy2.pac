function FindProxyForURL(url, host) {
    if (
        host === "chatgpt.com" ||
        shExpMatch(host, "*.chatgpt.com") ||
        host === "2ip.io"
    ) {
        return "SOCKS5 168.119.108.105:1080";
    }

    return "DIRECT";
}
