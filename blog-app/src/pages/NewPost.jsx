import { useState } from "react";
import { useNavigate } from "react-router";

const INITIAL_FORM = {
  title: "",
  author: "",
  body: "",
};

function validatePost(values) {
  const errors = {};

  if (!values.title.trim()) {
    errors.title = "Title is required.";
  } else if (values.title.trim().length < 3) {
    errors.title = "Title must be at least 3 characters.";
  }

  if (!values.author.trim()) {
    errors.author = "Author is required.";
  }

  if (!values.body.trim()) {
    errors.body = "Body is required.";
  } else if (values.body.trim().length < 10) {
    errors.body = "Body must be at least 10 characters.";
  }

  return errors;
}

export default function NewPost({ onAddPost }) {
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nextErrors = validatePost(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onAddPost(form);
    setForm(INITIAL_FORM);
    navigate("/");
  }

  return (
    <section>
      <h1>New Post</h1>
      <form onSubmit={handleSubmit} noValidate className="post-form">
        <div className="form-field">
          <label htmlFor="post-title">Title</label>
          <input
            id="post-title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            aria-invalid={Boolean(errors.title)}
          />
          {errors.title && (
            <p className="field-error" role="alert">
              {errors.title}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="post-author">Author</label>
          <input
            id="post-author"
            name="author"
            type="text"
            value={form.author}
            onChange={handleChange}
            aria-invalid={Boolean(errors.author)}
          />
          {errors.author && (
            <p className="field-error" role="alert">
              {errors.author}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="post-body">Body</label>
          <textarea
            id="post-body"
            name="body"
            rows="6"
            value={form.body}
            onChange={handleChange}
            aria-invalid={Boolean(errors.body)}
          />
          {errors.body && (
            <p className="field-error" role="alert">
              {errors.body}
            </p>
          )}
        </div>

        <button type="submit">Publish Post</button>
      </form>
    </section>
  );
}