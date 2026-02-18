import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';


export default function GrandTitre({ children }: PropsWithChildren) {
    return (
        <div className=" bg-gray-100  shadow-lg h-['80px']  ">
            {children}
        </div>
    );
}
