namespace LetItSinkInApp.Api.Dtos;

public class PostResponse {
    public required int Id { get; set; }
    public required string Content { get; set; }
    public required int UserId { get; set; }
    public required string Username { get; set; }
    public required DateTimeOffset CreatedAt { get; set; }
    public required int Likes { get; set; }
}