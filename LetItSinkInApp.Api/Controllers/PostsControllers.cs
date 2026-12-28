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
    public async Task<ActionResult<List<Post>>> GetAllAsync([FromQuery] string? author) {
        if(string.IsNullOrWhiteSpace(author)) return Ok(_context.Posts.ToList());
        var res = await _context.Posts.Where(post => post.User.Username == author.ToLower()).ToListAsync();
        return Ok(res);
    }

    [HttpGet("{id}")]
    public ActionResult<Post> GetById(int id) {
        var res = _context.Posts.FirstOrDefault(post => post.Id == id);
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

    [HttpPost("{id}/like")]
    public ActionResult<Post> PostLike(int id) {
        var res = _context.Posts.FirstOrDefault(post => post.Id == id);
        if(res == null) return NotFound();
        res.Likes += 1;
        _context.SaveChanges();
        return Ok(res);
    }

    [HttpPut("{id}")]
    public IActionResult UpdateQuote(int id, Post updated) {
        if(string.IsNullOrWhiteSpace(updated.Content)) return BadRequest("Post doesn't have content.");
        if(string.IsNullOrWhiteSpace(updated.User.Username)) return BadRequest("Post is missing author.");
        var res = _context.Posts.FirstOrDefault(post => post.Id == id);
        if(res == null) return NotFound();
        res.Content = updated.Content;
        res.User.Username = updated.User.Username;
        _context.SaveChanges();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteQuote(int id) {
        var res = _context.Posts.FirstOrDefault(post => post.Id == id);
        if(res == null) return NotFound();
        _context.Posts.Remove(res);
        _context.SaveChanges();
        return NoContent();
    }

}