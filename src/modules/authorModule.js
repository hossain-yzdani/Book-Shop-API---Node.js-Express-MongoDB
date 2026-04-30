import mongoose from "mongoose";

const authorSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, "نام نویسنده الزامی است"],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, "نام خانوادگی نویسنده الزامی است"],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, "توضیحات نویسنده الزامی است"],
      maxlength: [1000, "توضیحات نمی‌تواند بیشتر از 1000 کاراکتر باشد"],
    },
    books: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
      },
    ],
    avatar: {
      type: String,
      default: "/authors/default-avatar.jpg",
    },
  },
  {
    timestamps: true,
  },
);

authorSchema.pre("save", function (next) {
  if (!this.slug) {
    this.slug = `${this.firstName}-${this.lastName}`
      .toLowerCase()
      .replace(/\s+/g, "-");
  }
  next();
});

const Author = mongoose.model("Author", authorSchema);
export default Author;
