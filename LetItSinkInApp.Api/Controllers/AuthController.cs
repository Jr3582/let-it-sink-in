using Microsoft.AspNetCore.Mvc;
using LetItSinkInApp.Models;
using LetItSinkInApp.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using LetItSinkInApp.Api.Dtos;
using System.Text.RegularExpressions;
using System.Security.Claims;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.AspNetCore.Authorization;

namespace LetItSinkInApp.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    //DB CONTEXT
    private readonly AppDbContext _context;
    private readonly IConfiguration _configuration;

    public AuthController(AppDbContext context, IConfiguration configuration ) {
        this._context = context;
        this._configuration = configuration;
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

        var token = GenerateToken(user);
        
        var loginResponse = new LoginResponse
        {
            Token = token,
            UserResponse = userResponse
        };
        
        return Ok(loginResponse);
    }

    private string GenerateToken(User user)
    {
        List<Claim> claims = [
            new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
            new Claim(JwtRegisteredClaimNames.UniqueName, user.Username)
        ];

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"] ?? throw new InvalidOperationException("Jwt:Key is missing")));
        
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var descriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(claims),
            Expires = DateTime.UtcNow.AddHours(12),
            Issuer = _configuration["Jwt:Issuer"],
            Audience = _configuration["Jwt:Audience"],
            SigningCredentials = creds
        };
        return new JsonWebTokenHandler().CreateToken(descriptor);
    }

    [Authorize]
    [HttpGet("me")]
    public IActionResult Me()
    {
        return Ok("You're authenticated!");
    }

}