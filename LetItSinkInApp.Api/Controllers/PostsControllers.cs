using Microsoft.AspNetCore.Mvc;
using LetItSinkInApp.Models;
using LetItSinkInApp.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using LetItSinkInApp.Api.Dtos;
using System.Security.Claims;

namespace LetItSinkInApp.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PostsController : ControllerBase
{
    //DB CONTEXT
    private readonly AppDbContext _context;

    public PostsController(AppDbContext context) {
        this._context = context;
    }

    [HttpGet]
    public async Task<ActionResult<List<PostResponse>>> GetAllAsync([FromQuery] string? author) {
        var query = _context.Posts.AsQueryable();
        
        if(!string.IsNullOrWhiteSpace(author))
        {
            query = query.Where(post => post.User.Username == author.ToLower());
        }
        var res = await query
        .Select(post => new PostResponse
        {
            Id = post.Id,
            Content = post.Content,
            UserId = post.UserId,
            Username = post.User.Username,
            CreatedAt = post.CreatedAt,
            Likes = post.Likes
        }).ToListAsync();
        return Ok(res);
    }

    [Authorize]
    [HttpGet("{id}")]
    public async Task<ActionResult<PostResponse>> GetById(int id) {
        var res = await _context.Posts
        .Where(post => post.Id == id)
        .Select(post => new PostResponse
        {
            Id = post.Id,
            Content = post.Content,
            UserId = post.UserId,
            Username = post.User.Username,
            CreatedAt = post.CreatedAt,
            Likes = post.Likes
        }).FirstOrDefaultAsync();
        if(res == null) return NotFound();
        return Ok(res);
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<PostResponse>> PostQuote(CreatePostRequest postRequest) {
        if(string.IsNullOrWhiteSpace(postRequest.Content)) return BadRequest("Post doesn't have content.");
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var username = User.FindFirstValue(ClaimTypes.Name);
        if(userId is null) return Unauthorized();
        if(username is null) return BadRequest("Invalid Username");
        var post = new Post
        {
            UserId = int.Parse(userId),
            Content = postRequest.Content

        };

        _context.Posts.Add(post);
        await _context.SaveChangesAsync();

        var postResponse = new PostResponse
        {
            Id = post.Id,
            Content = post.Content,
            UserId = post.UserId,
            Username = username,
            CreatedAt = post.CreatedAt,
            Likes = post.Likes
        };
        return Ok(postResponse);
    }

    [Authorize]
    [HttpPost("{id}/like")]
    public async Task<ActionResult<PostResponse>> PostLike(int id) {
        var post = await _context.Posts.FirstOrDefaultAsync(post => post.Id == id);
        if(post == null) return NotFound();
        post.Likes += 1;
        await _context.SaveChangesAsync();
        var res = await _context.Posts
        .Where(post => post.Id == id)
        .Select(post => new PostResponse
        {
            Id = post.Id,
            Content = post.Content,
            UserId = post.UserId,
            Username = post.User.Username,
            CreatedAt = post.CreatedAt,
            Likes = post.Likes
        }).FirstOrDefaultAsync();
        if(res == null) return NotFound();
        return Ok(res);
    }

    [Authorize]
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateQuote(int id, UpdatePostRequest updatePostRequest) {
        if(string.IsNullOrWhiteSpace(updatePostRequest.Content)) return BadRequest("Post doesn't have content.");
        var post = await _context.Posts.FirstOrDefaultAsync(post => post.Id == id);
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if(post == null) return NotFound();
        if(int.Parse(userId) != post.UserId) return Forbid();
        post.Content = updatePostRequest.Content;
        await _context.SaveChangesAsync();
        var res = await _context.Posts
        .Where(post => post.Id == id)
        .Select(post => new PostResponse
        {
            Id = post.Id,
            Content = post.Content,
            UserId = post.UserId,
            Username = post.User.Username,
            CreatedAt = post.CreatedAt,
            Likes = post.Likes
        }).FirstOrDefaultAsync();
        if(res == null) return NotFound();
        return Ok(res);
    }

    [Authorize]
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteQuote(int id) {
        var post = await _context.Posts.FirstOrDefaultAsync(post => post.Id == id);
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if(post == null) return NotFound();
        if(int.Parse(userId) != post.UserId) return Forbid();
        _context.Posts.Remove(post);
        await _context.SaveChangesAsync();

        return NoContent();
    }

}