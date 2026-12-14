const API_BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function main() {
  const response = await fetch(API_BASE_URL);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  const { books, members, loans } = await response.json();

  const bookArray = [];
  books.forEach((book) => {
    bookArray.push({ title: book.title, genre: book.genre });
  });

  const memberNames = members.map((m) => `${m.firstName} ${m.lastName}`);

  const genres = [...new Set(books.map((book) => book.genre))];

  const outOfStockBooks = books.filter((book) => book.available === 0);

  const today = new Date();
  const overdueLoans = loans.filter(
    (loan) => loan.returned === null && new Date(loan.due) < today,
  );

  const memberLoanCounts = members.map((member) => ({
    name: `${member.firstName} ${member.lastName}`,
    totalLoans: loans.filter((loan) => loan.memberId === member.id).length,
  }));

  console.log(
    bookArray,
    memberNames,
    genres,
    outOfStockBooks,
    overdueLoans,
    memberLoanCounts,
  );
}

main().catch((error) => console.error(error));
