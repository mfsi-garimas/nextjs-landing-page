interface ClientLogo {
    image: string;
    id: number;
    name: string;
    createdAt: Date;
}

export interface HeroProps {
    clientLogo: ClientLogo[];
}