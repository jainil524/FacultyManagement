import { useParams } from 'react-router-dom';
import DeviceForm from './DeviceForm';
import { useEffect, useState } from 'react';

export default function DeviceFormPage() {
    const [mode, setMode] = useState(0);
    const { deviceid } = useParams();

    useEffect(() => {
        setMode(!!deviceid ? 1 : 0);
    }, [deviceid]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="max-w-2xl w-full">
                <h1 className="text-3xl font-bold text-center mb-6">
                    {mode === 1 ? 'Edit Device' : 'Add New Device'}
                </h1>
                <DeviceForm deviceid={deviceid} />
            </div>
        </div>
    );
}
