import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { QRCodeSVG } from 'qrcode.react';
import { Plus, Trash2, Download } from 'lucide-react';
import { Table } from '../types';

export const AdminTables: React.FC = () => {
    const { tables, activeCafeId, addTable, removeTable } = useStore();
    const [newTableNumber, setNewTableNumber] = useState('');

    const handleAddTable = (e: React.FormEvent) => {
        e.preventDefault();
        if (newTableNumber.trim() === '' || !activeCafeId) return;

        // Check if table already exists
        if (tables.some(t => t.number.toLowerCase() === newTableNumber.trim().toLowerCase())) {
            alert("Table already exists!");
            return;
        }

        const newTable: Table = {
            id: `TBL-${Date.now()}`,
            cafeId: activeCafeId,
            number: newTableNumber.trim()
        };
        addTable(newTable);
        setNewTableNumber('');
    };

    const downloadQR = (tableNumber: string) => {
        const svg = document.getElementById(`qr-${tableNumber}`);
        if (!svg) return;

        const svgData = new XMLSerializer().serializeToString(svg);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height + 40; // Add space for text
            if (ctx) {
                ctx.fillStyle = "white";
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, 0, 0);

                ctx.fillStyle = "black";
                ctx.font = "bold 20px sans-serif";
                ctx.textAlign = "center";
                ctx.fillText(`Table ${tableNumber}`, canvas.width / 2, canvas.height - 15);
            }

            const pngFile = canvas.toDataURL("image/png");
            const downloadLink = document.createElement("a");
            downloadLink.download = `QR_Table_${tableNumber}.png`;
            downloadLink.href = `${pngFile}`;
            downloadLink.click();
        };

        img.src = "data:image/svg+xml;base64," + btoa(svgData);
    };

    const getQRUrl = (tableNumber: string) => {
        // Create full URL to customer app with query param including cafeId
        const baseUrl = window.location.origin;
        return `${baseUrl}?cafeId=${activeCafeId}&table=${encodeURIComponent(tableNumber)}`;
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-serif font-bold text-white mb-2">Table & QR Management</h2>
                    <p className="text-cafe-muted">Create tables and generate QR codes for digital ordering.</p>
                </div>
            </div>

            {/* Add New Table Form */}
            <div className="bg-cafe-800 p-6 rounded-xl border border-cafe-700 shadow-xl">
                <form onSubmit={handleAddTable} className="flex gap-4 items-end">
                    <div className="flex-1 max-w-xs">
                        <label className="block text-sm font-medium text-cafe-muted mb-1">New Table Number/Name</label>
                        <input
                            type="text"
                            value={newTableNumber}
                            onChange={(e) => setNewTableNumber(e.target.value)}
                            placeholder="e.g. 1, 2, A1, VIP"
                            className="w-full bg-cafe-900 border border-cafe-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-cafe-accent focus:ring-1 focus:ring-cafe-accent"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="bg-cafe-accent hover:bg-amber-600 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                        <Plus className="w-5 h-5" />
                        Add Table
                    </button>
                </form>
            </div>

            {/* Tables Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
                {tables.map(table => (
                    <div key={table.id} className="bg-cafe-800 rounded-xl border border-cafe-700 overflow-hidden flex flex-col group">
                        <div className="p-4 border-b border-cafe-700 flex justify-between items-center bg-cafe-900/50">
                            <h3 className="font-bold text-lg text-white">Table {table.number}</h3>
                            <button
                                onClick={() => removeTable(table.id)}
                                className="text-red-400 hover:text-red-300 transition-colors p-1"
                                title="Delete Table"
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-6 flex flex-col items-center justify-center flex-1 space-y-4 bg-white">
                            <div className="p-2 bg-white rounded-lg">
                                <QRCodeSVG
                                    id={`qr-${table.number}`}
                                    value={getQRUrl(table.number)}
                                    size={150}
                                    level="Q"
                                    includeMargin={true}
                                />
                            </div>
                            <div className="text-center w-full">
                                <p className="text-xs text-gray-500 break-all">{getQRUrl(table.number)}</p>
                            </div>
                        </div>
                        <div className="p-4 border-t border-cafe-700 bg-cafe-800">
                            <button
                                onClick={() => downloadQR(table.number)}
                                className="w-full flex items-center justify-center gap-2 bg-cafe-700 hover:bg-cafe-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                            >
                                <Download className="w-4 h-4" />
                                Download QR
                            </button>
                        </div>
                    </div>
                ))}
                {tables.length === 0 && (
                    <div className="col-span-full text-center py-12 bg-cafe-800 rounded-xl border border-cafe-700">
                        <p className="text-cafe-muted text-lg">No tables created yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
