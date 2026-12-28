namespace LetItSinkInApp.Models;

public class Post {
    public int Id { get; set; }
    public string Content { get; set; } = "";
    public int UserId { get; set; }
    public User User { get; set; } = null!;
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    public int Likes { get; set; } = 0;
}