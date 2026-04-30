import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "عنوان کتاب الزامی است"],
      trim: true,
      maxlength: [200, "عنوان نمی‌تواند بیشتر از 200 کاراکتر باشد"],
    },
    slug: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Author",
      required: [true, "نام نویسنده الزامی است"],
      trim: true,
    },
    publisher: {
      type: String,
      default: "",
      trim: true,
    },
    isbn: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "قیمت کتاب الزامی است"],
      min: [0, "قیمت نمی‌تواند منفی باشد"],
    },
    discount: {
      type: Number,
      default: 0,
      min: [0, "تخفیف نمی‌تواند منفی باشد"],
      max: [100, "تخفیف نمی‌تواند بیشتر از 100 درصد باشد"],
    },
    stock: {
      type: Number,
      required: [true, "موجودی کتاب الزامی است"],
      min: [0, "موجودی نمی‌تواند منفی باشد"],
      default: 0,
    },
    category: {
      type: String,
      default: "other",
    },
    description: {
      type: String,
      maxlength: [2000, "توضیحات نمی‌تواند بیشتر از 2000 کاراکتر باشد"],
      default: "",
    },
    coverImage: {
      type: String,
      default: "/images/default-book.jpg",
    },
    pages: {
      type: Number,
      min: [1, "تعداد صفحات باید حداقل 1 باشد"],
    },
    bookLanguage: {
      type: String,
      default: "persian",
    },
    publishDate: {
      type: Date,
    },
    status: {
      type: String,
      default: "available",
    },
    avgRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

bookSchema.virtual("finalPrice").get(function () {
  if (this.discount && this.discount > 0) {
    return this.price * (1 - this.discount / 100);
  }
  return this.price;
});

bookSchema.index({ title: "text", author: "text", description: "text" });
bookSchema.index({ price: 1 });
bookSchema.index({ createdAt: -1 });

bookSchema.pre("save", function (next) {
  if (!this.slug) {
    this.slug = `$${this.title}`
      .toLowerCase()
      .replace(/\s+/g, "-");
  }
  next();
});

const Book = mongoose.model("Book", bookSchema);
export default Book;
