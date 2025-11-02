import type { Metadata } from "next";


export const metadata: Metadata = {
    title: 'Curriculum Vitae Emmanuel Torres Charca',
    description: 'Curriculum Vitae Emmanuel Torres Charca',
    keywords: ['Emmanuel Torres Charca',
        'Curriculum Vitae',
        'CV',
        'Software Developer',
        'Civil Engineer',
        'Ingeniero Civil',
        'BIM'
    ]
};

export default function AboutPage() {
    return (
        <>
            <span className="text-5xl">About Page</span>
        </>
    )
}

