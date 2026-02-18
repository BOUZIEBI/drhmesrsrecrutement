import React, { useRef, useState } from 'react';
import { usePage } from '@inertiajs/react';
import { Card, CardContent } from '@/Components/ui/card';

interface PropsEspacecandidat{
  lienpath:string
}


export default function Index({lienpath }:PropsEspacecandidat) {
    
    const user = usePage().props.auth.user;

    return (
        <div className="h-screen w-full ">
            <Card>
                <CardContent className=' h-screen '>                               
                    <iframe className=' w-full h-full ' src={`/storage/${lienpath}`} title="apercu"></iframe>                              
                </CardContent>
            </Card>  
        </div>
    );

}