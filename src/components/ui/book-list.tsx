import type { BookReference } from "@/domain/topic";

export function BookList({ books }: { books: readonly BookReference[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {books.map((book) => (
        <li key={`${book.author}-${book.title}`}>
          {book.author.replace(/\.$/, "")}.{" "}
          <cite className="font-semibold">{book.title}</cite>
          {book.publisher && `. ${book.publisher}`}
          {book.year && `, ${book.year}`}.
        </li>
      ))}
    </ul>
  );
}
