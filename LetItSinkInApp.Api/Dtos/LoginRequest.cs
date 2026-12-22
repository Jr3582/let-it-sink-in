namespace LetItSinkInApp.Api.Dtos;
public class LoginRequest
{
    required public string Username { set; get; }
    required public string Password { set; get; }
}