namespace LetItSinkInApp.Api.Dtos;
public class UserResponse
{
    required public int Id { set; get; }
    required public string Username { set; get; }
    required public string Email { set; get;}
    required public DateTimeOffset CreatedAt { set; get; }
}