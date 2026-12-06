import { services } from "@/data/services";

export interface Link {
    label: string;
    href: string;
}

export interface FooterColumn {
    label: string;
    links: Link[];
}

export interface SocialLink extends Link {
    platform: "instagram" | "linkedIn";
}

export const footerSocialLinks: SocialLink[] = [
    {
        platform: "instagram",
        label: "Instagram de Postesados",
        href: "https://www.instagram.com/postesadosjhp/",
    },
    {
        platform: "linkedIn",
        label: "LinkedIn de Postesados",
        href: "https://www.linkedin.com/company/postesados-jhp/about/",
    },
];

export const footerColumns: FooterColumn[] = [
    {
        label: "Nosotros",
        links: [
            { label: "Sobre Postesados JHP", href: "/nosotros" },
            { label: "Compromiso Técnico", href: "/nosotros#compromiso-tecnico" },
            { label: "Grupo Empresarial", href: "/grupo-empresarial" },
        ],
    },
    {
        label: "Qué Hacemos",
        // Todos los servicios: así ninguno depende de un único enlace interno.
        links: services.map((service) => ({ label: service.title, href: `/servicios/${service.id}` })),
    },
    {
        label: "Proyectos",
        links: [
            { label: "Todos los Proyectos", href: "/proyectos" },
        ],
    },
    {
        label: "Legal",
        links: [
            { label: "Política de Privacidad", href: "/privacidad" },
            { label: "Términos de Uso", href: "/terminos" },
        ],
    },
];
