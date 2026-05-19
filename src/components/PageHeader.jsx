export default function PageHeader({ title, breadcrumb, children }) {
    return (
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
                <nav className="flex text-sm text-gray-400 mt-1 font-medium">
                    <span>Dashboard</span>
                    <span className="mx-2">/</span>
                    <span className="text-hijau">{breadcrumb}</span>
                </nav>
            </div>
            <div id="header-action">
                {children}
            </div>
        </div>
    );
}