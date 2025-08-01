import Image from 'next/image';
import React from 'react'
import Link from 'next/link';

const Blogcard = (props) => {
    return (
        <div className='bg-white shadow-lg rounded-2xl w-[350px] min-h-[400px] p-4 flex flex-col gap-2 '  >

            <Image src='/SliderH1.jpg' className='!object-cover rounded-lg' alt='' height={250} width={334} />

            <h2 className='font-[600] text-xl text-[var(--accent)]'>
                {(props.title || "").slice(0, 65)} {(props.title || "").length > 65 && "..."}
            </h2>
            <p className='mb-4'>
                {(props.des || "").slice(0, 100)}{(props.des || "").length > 100 && "..."}
            </p>
            <Link href={props.link ? props.link : ""} className="btn w-fit">{props.linkText}ReadMore</Link>

        </div >
    )
}

export default Blogcard;
