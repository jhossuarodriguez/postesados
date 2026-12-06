export interface CompanyStat {
    value: string;
    label: string;
}

// Única fuente de los datos de contacto: footer, página de contacto, SEO y textos legales.
export const companyContact = {
    heading: "Oficina",
    address: {
        label: "Calle del Seminario #60, Piantini, Piso 3, Local 15, Santo Domingo, República Dominicana",
        street: "Calle del Seminario #60, casi esquina Avenida 27 de Febrero, Sector Piantini, Piso 3, Local 15",
        region: "Distrito Nacional",
        postalCode: "10148",
        // Búsqueda por dirección: la ficha de Google de la empresa aún no es pública.
        href: "https://www.google.com/maps/search/?api=1&query=Calle+del+Seminario+60%2C+Piantini%2C+Santo+Domingo",
    },
    // El primero es el principal (el de la ficha de Google): lo usan el header, el hero y el schema.
    phones: [
        { label: "(809) 692-4277", href: "tel:+18096924277" },
        { label: "(809) 222-5652", href: "tel:+18092225652" },
        { label: "(809) 518-9910", href: "tel:+18095189910" },
    ],
    email: { label: "postesados@gmail.com", href: "mailto:postesados@gmail.com" },
    whatsapp: { phone: "+18096924277", href: "https://wa.me/18096924277" },
    hours: {
        label: "Lunes a sábado, de 8:00 a.m. a 6:00 p.m. Domingo cerrado.",
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "18:00",
    },
};

export const companyStats: CompanyStat[] = [
    { value: "35–70", label: "MPa en hormigones de alta resistencia" },
    { value: "3", label: "Sistemas: pretensado, postensado y armado" },
    { value: "2", label: "Modalidades de postensado" },
    { value: "360°", label: "Diseño, suministro, instalación y control" },
];
