import getAllClientLogo from "@/lib/data/client_logo"
import AnimateHero from "./animations/hero";

export default async function Hero() {
    const clientLogo = await getAllClientLogo();
    return (
        <AnimateHero clientLogo={clientLogo} />
    )
}