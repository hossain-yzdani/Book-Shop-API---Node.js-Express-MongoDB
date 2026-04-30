import Author from "../modules/authorModule.js";

export const getAuthors = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const authors = await Author.find().populate(
      "books",
      "title pages category bookLanguage",
    );
    res.json({ data: authors, message: "success" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createAuthor = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { firstName, lastName, description, ...rest } = req.body;
    if (!firstName || !lastName || !description) {
      return res.status(400).json({
        message: "the firstName, lastName and description feilds are required",
      });
    }
    const newAuthor = new Author({
      firstName,
      lastName,
      description,
      ...rest,
    });
    await newAuthor.save();
    const populatedAuthor = await Author.findById(newAuthor._id).populate(
      "books",
    );
    res.status(201).json({ data: populatedAuthor, message: "success" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAuthor = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const author = await Author.findById(req.params.id).populate("books");
    if (!author) {
      return res
        .status(404)
        .json({ message: "the author with the given id was not found" });
    }
    res.json({ data: author, message: "success" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateAuthor = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const updatedAuthor = await Author.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    ).populate("books");
    if (!updatedAuthor) {
      return res
        .status(404)
        .json({ message: "the author with the given id was not found" });
    }
    res.json({ data: updatedAuthor, message: "success" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteAuthor = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const deletedAuthor = await Author.findByIdAndDelete(req.params.id);
    if (!deletedAuthor) {
      return res
        .status(404)
        .json({ message: "the author with the given id was not found" });
    }
    res.json({ data: deleteAuthor, message: "success" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
