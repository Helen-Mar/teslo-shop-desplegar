interface Props {
    title: string;
    subTitle?: string;
}

export const CustomJumbotrom = ({title, subTitle}: Props) => {
    const defaultSubTitle = '¡Tu estilo, a un clic de distancia!'

    return (
        <div>
            <section className="py-10 px-4 lg:px-8 bg-muted/30">
                <div className="container mx-auto text-center">
                <h1 className="text-2xl lg:text-5xl font-montserrat font-normal mb-6">
                    {title}
                </h1>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                    {subTitle || defaultSubTitle}
                </p>
                </div>
            </section>
        </div>
    )
}
