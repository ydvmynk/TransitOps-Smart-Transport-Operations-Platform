export function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex flex-col h-[60vh] items-center justify-center text-center">
      <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
      </div>
      <h2 className="text-xl font-semibold text-slate-900 mb-2">{title}</h2>
      <p className="text-slate-500 max-w-sm">This module is part of the TransitOps platform but hasn't been fully implemented in this preview.</p>
    </div>
  );
}

export function Vehicles() { return <PlaceholderPage title="Vehicles Management" />; }
export function Drivers() { return <PlaceholderPage title="Drivers Directory" />; }
export function Trips() { return <PlaceholderPage title="Trips & Routing" />; }
export function Maintenance() { return <PlaceholderPage title="Maintenance Schedule" />; }
export function FuelExpenses() { return <PlaceholderPage title="Fuel & Expenses" />; }
export function Reports() { return <PlaceholderPage title="Analytics & Reports" />; }
export function Settings() { return <PlaceholderPage title="Platform Settings" />; }