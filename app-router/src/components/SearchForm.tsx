'use client';

import { usePathname, useRouter } from 'next/navigation';

function SearchForm() {

  const router = useRouter();
  const pathname = usePathname();

  // 검색 버튼을 눌렀을 때 submit으로 URL 주소로 날려준다.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const input = e.currentTarget.search as HTMLInputElement;
    const keyword = input.value.trim();

    router.push(`${pathname}?q=${keyword}`);

  };

  return (
    <form className="border border-slate-400 p-4 m-4 rounded flex justify-center" onSubmit={handleSubmit}>
      <label htmlFor="">
        <input
          type="search"
          id="search"
          className="border border-slate-400 rounded indent-2"
        />
      </label>
      <button
        type="submit"
        className="bg-blue-500 px-2 py-0.5 ml-2 rounded font-bold">
        검색
      </button>
    </form>
  );
}
export default SearchForm
