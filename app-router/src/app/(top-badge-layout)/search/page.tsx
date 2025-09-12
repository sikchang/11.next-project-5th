import { Photo } from '@/@typys/type';
import SearchForm from '@/components/SearchForm';
import fetchPhotos from '@/utils/fetchPhotos';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Triangle | Search",
};

/*
1. query string을 받아서 검색어를 추출 (프롭스 조회)
2. 모든 photos의 데이터 가져오기 (fetch)
3. keyword를 가지고 filter로 검색어에 맞는 사진만 추출
4. map으로 사진을 반복해서 렌더링
*/

async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {

  // searchParams를 읽으면 해당 페이지는 dynamic이 된다.
  const { q } = await searchParams;
  const keyword = q?.trim() || "";
  const data = await fetchPhotos();

  const results = keyword
    ? data.filter(p => p.author.toLowerCase().includes(keyword.toLowerCase())) : [];


  return (
    <div className='px-4'>
      <SearchForm />
      {
        keyword && (
          <p className='mt-6 text-sm'>
            <b>{ keyword }</b> 검색 결과 : { results.length }건
          </p>
        )
      }
      <ul className='grid grid-cols-2 gap-4 mt-4 md:grid-cols-3'>
        {
          results.map((p) => (
            <li key={p.id} className="p-4">
              <Link href={`/photos/${p.id}`} aria-label={`${p.id}번 이미지로 이동합니다.`}>
                <Image
                  src={p.download_url}
                  alt={p.author}
                  key={p.id}
                  width={400}
                  height={300}
                />
              </Link>
              <span className='block px-2 py-2 text-white/90 truncate'>Photo by {p.author}</span>
            </li>
          ))
        }
      </ul>
    </div>
  );
}
export default Page
