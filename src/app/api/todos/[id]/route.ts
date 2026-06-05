import { Todo } from '@/src/generated/prisma/client';
import prisma from '@/src/lib/prisma';
import { NextResponse } from 'next/server'
import * as yup from 'yup';


interface Segments {
    params: Promise<{
        id: string;
    }>
}

const getTodo = async( id: string ):Promise<Todo | null> => {

    const todo = await prisma.todo.findFirst({ where: {id} });
    return todo;

}

export async function GET(request: Request, {params}: Segments) { 

const todo = await getTodo((await params).id);

    if ( !todo ) {
        return NextResponse.json({ message: `Todo con id ${(await params).id} no existe` }, { status: 404 });
    }

    return NextResponse.json(todo);
  
  }



const putSchema = yup.object({
    complete: yup.boolean().optional(),
    description: yup.string().optional()
});

export async function PUT(request: Request, {params}: Segments) { 

    const todo = await getTodo((await params).id);

    if ( !todo ) {
        return NextResponse.json({ message: `Todo con id ${(await params).id} no existe` }, { status: 404 });
    }

    try {

        const { complete, description, ...rest } = await putSchema.validate( await request.json() );
    
        const updatedTodo = await prisma.todo.update({
            where: { id: (await params).id },
            data: { complete, description }
        })
    
        return NextResponse.json(updatedTodo);
        
    } catch (error) {
        
        return NextResponse.json(error, { status: 400 });

    }

}