import { Ellipsis } from 'lucide-react';
import React from 'react';
import { Pie, PieChart, Tooltip, ResponsiveContainer, Cell, Legend, Label } from 'recharts';

const data = [
    { name: 'Cardiology', value: 400 },
    { name: 'Neurology', value: 300 },
    { name: 'Pediatrics', value: 300 },
    { name: 'Orthopedic', value: 200 },
    { name: 'Other', value: 500 },
];

const COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#374151'];

export default function PatientPiechart() {

    const totalPatients = data.reduce((acc, curr) => acc + curr.value, 0);

    return (
        <div className='border border-gray-200 p-4 rounded-xl w-70 shadow-sm bg-white'>
            <div className="flex items-center justify-between mb-2">
                <span>
                    <h3 className='font-bold text-gray-800 text-sm'>Patient Overview</h3>
                    <p className='text-[10px] text-gray-400 uppercase tracking-wider'>By Department</p>
                </span>
                <Ellipsis size={16} className="text-gray-400 cursor-pointer" />
            </div>

            <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={65}
                            outerRadius={85}
                            paddingAngle={3}
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}


                            <Label
                                value={totalPatients}
                                position="center"
                                fill="#1F2937"
                                style={{
                                    fontSize: '24px',
                                    fontWeight: 'bold',
                                    fontFamily: 'sans-serif'
                                }}
                            />
                            <Label
                                value="Total Patients"
                                position="center"
                                dy={20}
                                fill="#9CA3AF"
                                style={{
                                    fontSize: '12px',
                                    fontFamily: 'sans-serif'
                                }}
                            />
                        </Pie>

                        <Tooltip />
                        <Legend
                            verticalAlign="bottom"
                            align="center"
                            iconType="circle"
                            wrapperStyle={{ fontSize: '11px', paddingTop: '15px' }}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}