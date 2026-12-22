namespace LetItSinkInApp.Api.Dtos;
public class RegisterRequest
{
    required public string Username { set; get; }
    required public string Password { set; get; }
    required public string Email { set; get;}
}