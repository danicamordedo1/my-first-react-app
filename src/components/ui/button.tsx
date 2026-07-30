export function Button({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
    return (
        <button
            className="bg-black hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
            onClick={onClick}
        >
            {children}
        </button>
    );
}