import { twMerge } from 'tailwind-merge';

const GridContainer = ({ name, description, className, children }) => {
    return (
        <section className="overflow-hidden rounded-md border border-sky-200 bg-white shadow-md shadow-sky-200/60">
            <div className="border-b border-sky-100 bg-sky-50 px-5 py-3">
                <h3 className="text-xl font-semibold text-sky-900">{name}</h3>
                {description && <p className="text-xs md:text-sm text-slate-500">{description}</p>}
            </div>

            <div className={twMerge('grid grid-cols-2 gap-4 bg-white p-3 md:grid-cols-5 md:p-5', className)}>
                {children}
                {children?.length === 0 && (
                    <div className="col-span-full flex w-full items-center justify-center py-8 md:text-lg">
                        <p className="text-slate-400">Not enough data.</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default GridContainer;