import fetchPhotos from '@/utils/fetchPhotos';
import { Metadata } from 'next'
import Image from 'next/image';
import Link from 'next/link';


export const metadata: Metadata = {
  title: 'Triangle | Photos',
  description: 'Photos page',
}


async function Page() {

  const data = await fetchPhotos();

  console.log(data);

  return (
    <div>
      <ul className='grid grid-cols-2 gap-4 p-4'>
        {
          data.map(({id,download_url, author, width}) => (
            <li key={id} className='mb-4'>
              <Link href={`/photos/${id}`}>
                <Image
                  src={download_url}
                  alt={author}
                  width={200}
                  height={(200 * width) / 300}
                  style={{ height: '100%' }}
                />
              </Link>
              <span>작가 : {author}</span>
            </li>
          ))
        }
      </ul>
    </div>
  )
}
export default Page
