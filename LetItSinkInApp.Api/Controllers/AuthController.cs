using Microsoft.AspNetCore.Mvc;
using LetItSinkInApp.Models;
using LetItSinkInApp.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using LetItSinkInApp.Api.Dtos;
using System.Text.RegularExpressions;

namespace LetItSinkInApp.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    //DB CONTEXT
    private readonly AppDbContext _context;

    public AuthController(AppDbContext context) {
        this._context = context;
    }
    
    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterRequest request)
    {
        if(string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Username)) return BadRequest("Error: Empty username or email");
        if(!Regex.IsMatch(request.Email, @"^[^@\s]+@[^@\s]+\.[^@\s]+$", RegexOptions.IgnoreCase)) return BadRequest("Error: Email format is incorrect");
        if(request.Password.Length < 8 || !Regex.IsMatch(request.Password, @"[0-9]") || !Regex.IsMatch(request.Password, @"[a-z]") || !Regex.IsMatch(request.Password, @"[A-Z]") || !Regex.IsMatch(request.Password, @"[^A-Za-z0-9]")) return BadRequest("Bad password");
        var userSearch = await _context.Users.FirstOrDefaultAsync(user => user.Username == request.Username.ToLower());
        if(userSearch != null) return Conflict("Error: Username already exists!");
        var emailSearch = await _context.Users.FirstOrDefaultAsync(user => user.Email == request.Email.ToLower());
        if(emailSearch != null) return Conflict("Error: Email already exists!");
        var hasher = new PasswordHasher<string>();
        var passwordHash = hasher.HashPassword(request.Username, request.Password);
        var newUser = new User
        {
            Username = request.Username.ToLower(),
            PasswordHash = passwordHash,
            Email = request.Email.ToLower()
        };

        _context.Add(newUser);
        await _context.SaveChangesAsync();

        var userResponse = new UserResponse
        {
            Id = newUser.Id,
            Username = newUser.Username,
            Email = newUser.Email,
            CreatedAt = newUser.CreatedAt
        };
        
        return Ok(userResponse);
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest loginRequest)
    {
        var user = await _context.Users.FirstOrDefaultAsync(user => user.Username == loginRequest.Username.ToLower());
        if(user == null) return Unauthorized("Error: Incorrect username or password");
        var hasher = new PasswordHasher<User>();
        var res = hasher.VerifyHashedPassword(user, user.PasswordHash, loginRequest.Password);
        if(res == PasswordVerificationResult.Failed) return Unauthorized("Error: Incorrect username or password");
        
        var userResponse = new UserResponse
        {
            Id = user.Id,
            Username = user.Username,
            Email = user.Email,
            CreatedAt = user.CreatedAt
        };
        return Ok(userResponse);
    }

}