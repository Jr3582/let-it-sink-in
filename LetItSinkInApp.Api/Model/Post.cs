namespace LetItSinkInApp.Models;

public class Post {
    public int Id { get; set; }
    public string Content { get; set; }
    public string AuthorName { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
    public int Likes { get; set; }
}