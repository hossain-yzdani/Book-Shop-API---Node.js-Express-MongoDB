import Book from "../modules/bookModule.js";
import Author from "../modules/authorModule.js";

export const getBooks = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const books = await Book.find().populate(
      "author",
      "firstName lastName slug",
    );
    res.json({ data: books, message: "success" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createBook = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { title, author, price, ...rest } = req.body;

    if (!title || !author || !price) {
      return res
        .status(400)
        .json({ message: "the title, author and price feilds are required" });
    }

    const existingAuthor = await Author.findById(author);
    if (!existingAuthor) {
      return res
        .status(404)
        .json({ message: "the author with the given id was not found" });
    }

    const newBook = new Book({
      title,
      author,
      price,
      ...rest,
    });

    await newBook.save();

    await Author.findByIdAndUpdate(author, {
      $push: { books: newBook._id },
    });

    const populatedBook = await Book.findById(newBook._id).populate("author");

    res.status(201).json({ data: populatedBook, message: "success" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getBook = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const book = await Book.findById(req.params.id).populate("author");
    if (!book) {
      return res
        .status(404)
        .json({ message: "the book with the given id was not found" });
    }
    res.json({ data: book, message: "success" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBook = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("author");

    if (!updatedBook) {
      return res
        .status(404)
        .json({ message: "the book with the given id was not found" });
    }

    res.json({ data: updatedBook, message: "success" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteBook = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook) {
      return res
        .status(404)
        .json({ message: "the book with the given id was not found" });
    }

    await Author.findByIdAndUpdate(deletedBook.author, {
      $pull: { books: deletedBook._id },
    });

    res.json({ data: deletedBook, message: "success" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
