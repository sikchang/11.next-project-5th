'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react';

function AnimatedPhotoList({data}:{data:string[]}) {


    const listRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
      let ctx: { revert(): void } | undefined;

      (async () => {
        if (typeof window === "undefined") return;

        const gsap = (await import("gsap")).default;
        const { ScrollTrigger } = await import("gsap/dist/ScrollTrigger");
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          const items = gsap.utils.toArray<HTMLElement>(".photo-item");

          items.forEach((el) => {
            gsap.from(el, {
              opacity: 0,
              y: 30,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 65%",
                toggleActions: "play none none reverse",
                // markers:true
              },
            });
          });
        }, listRef);

        return () => ctx?.revert();
      })();
    }, []);

  // 주의 사항 애니메이션 작동 하는 부분에 Css가 있으면 안됨
  // ex) .photo-item { opacity:0 } 이런식으로 있으면 안됨
  // gsap이 우선순위가 밀려서 작동하지 않음
  // 반드시 인라인 스타일로만 제어해야함
  // ex) <li style={{opacity:0}} className='photo-item'> 안됨
  return (
    <ul ref={listRef} className='flex flex-col gap-20 p-3 items-center'>
        {
          data.map((url) => (
            <li key={url} className='photo-item'>
              <Image
                src={url}
                alt={''}
                width={400}
                height={300}
              />
            </li>
          ))}
      </ul>
  )
}
export default AnimatedPhotoList
