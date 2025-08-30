"use client"
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@radix-ui/react-label'
import { Database, LucideLoader2, MoveUp, RefreshCcw } from 'lucide-react'
import React, { useState } from 'react'

type Props = {}

const VectorDBPage = (props: Props) => {
    const [isUploading, setisUploading] = useState(false)
    const [indexname, setIndexname] = useState("")
    const [ namespace, setnamespace] = useState("")

    
    const onStartUpload = async() =>{
        console.log(namespace,indexname , "hi there");
        const response = await fetch('api/updatedatabase' , {method:'POST' , body: JSON.stringify({
            indexname,
            namespace
        })});
        console.log(response);
        // await processStreamedProgress(response);
        
    }
  return (
    <main className='flex flex-col items-center p-24'>
        <Card>
            <CardHeader>
                <CardTitle>Update Knowledge Base</CardTitle>
                <CardDescription>Add new documents to your vector DB</CardDescription>
            </CardHeader>
            <CardContent>
                <div className='grid grid-cols-3 gap-4'>
                    <div className='col-span-2 grid gap-4 border rounded-lg p-6'>
                        <div className='gap-4 relative'>
                            <Button className='absolute -right-4 -top-4' variant={'ghost'} size={'icon'}>
                                <RefreshCcw/>
                            </Button> 
                            <Label> Files lists</Label>
                            <Textarea readOnly
                            className='min-h-24 resize-none border p-3 shadow-none disabled:cursor-default focus-visible:ring-0 text-sm text-muted-foreground '
                            />
                        </div>  
                        <div className='grid grid-cols-2 gap-4'>
                            <div className='grid gap-2'>
                                <Label>
                                    Index Name
                                </Label>
                                <Input value={indexname} onChange={e => setIndexname(e.target.value)} placeholder='index name' disabled={isUploading} className='disabled:cursor-default'/>
                            </div>
                            <div className='grid gap-2'>
                                <Label>
                                    Namespace
                                </Label>
                                <Input value={namespace} onChange={e => setnamespace(e.target.value)} placeholder='namespace' disabled={isUploading} className='disabled:cursor-default'/>

                            </div>
                        </div>
                    </div>
                    <Button onClick={onStartUpload} variant={'outline'} className='w-full h-full cursor-pointer' disabled={isUploading}>
                        <span className='flex flex-row'>
                        <Database size={50} className='stroke-red-500'/>
                        <MoveUp className='stroke-red-500'/>
                        </span>
                    </Button>
                </div>
                {isUploading && <div className='mt-4'>
                    <Label>File Name</Label>
                    <div className='flex flex-row items-center gap-4 '>
                        <Progress value={50}/>
                        <LucideLoader2 className='stroke-red-500 animate-spin'/>
                    </div>
                </div>}
            </CardContent>
        </Card>
    </main>
  )
}

export default VectorDBPage