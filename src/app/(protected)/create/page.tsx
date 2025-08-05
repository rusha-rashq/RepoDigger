'use client'    
import React from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'
import { api } from '~/trpc/react'
import { toast } from 'sonner'
import useRefetch from '~/hooks/use-refetch'

type FormInput = {
    repoUrl: string
    projectName: string
    githubToken?: string
}

const CreatePage = () => {
    const { register, handleSubmit, reset } = useForm<FormInput>()
    const createProject = api.project.createProject.useMutation()
    const refetch = useRefetch()    

    function onSubmit(data: FormInput) {
        createProject.mutate({
            githubUrl: data.repoUrl,
            name: data.projectName,
            githubToken: data.githubToken
        }, {
            onSuccess: () => {
                toast.success('Project created successfully')
                refetch()
                reset()
            },
            onError: () => {
                toast.error('Failed to create project')
            }
        })
        return true
    }

    return (
        <div className='flex items-center gap-12 h-full justify-center'>
            <img src='/github.avif' alt="GitHub" className='h-56 w-auto rounded-md' />
            <div>
                <div>
                    <h1 className='font-semibold text-2xl'>Link your Github Repository</h1>
                    <p className='text-sm text-muted-foreground'>Paste your repository URL to connect it with RepoDigger</p>
                </div>
                <div className="h-4"></div>
                <div>
                    <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
                        <Input
                            {...register('projectName', { required: true })}
                            placeholder='Project Name'
                            required
                        />
                        <div className="h-1"></div>
                        <Input
                            {...register('repoUrl', { required: true })}
                            placeholder='Github Repository URL'
                            type='url'
                            required
                        />
                        <div className="h-1"></div>
                        <Input
                            {...register('githubToken')}
                            placeholder='Github Token (Optional)'
                        />
                        <div className="h-4"></div>
                        <Button className="bg-blue-900 hover:bg-blue-800 text-white" type ='submit' disabled={createProject.isPending}>
                            Create Project
                        </Button>
                    </form>

                </div>
            </div>
        </div>
    )
}

export default CreatePage
