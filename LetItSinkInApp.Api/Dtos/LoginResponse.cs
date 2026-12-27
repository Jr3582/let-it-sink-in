

namespace LetItSinkInApp.Api.Dtos;
public class LoginResponse
{
    required public string Token { set; get; }
    required public UserResponse UserResponse { set; get; }
}