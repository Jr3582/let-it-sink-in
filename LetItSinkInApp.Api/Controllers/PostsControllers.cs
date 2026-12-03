using Microsoft.AspNetCore.Mvc;
using LetItSinkInApp.Models;
using LetItSinkInApp.Data;
using Microsoft.EntityFrameworkCore;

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
    public ActionResult<List<Post>> GetAll([FromQuery] string? author) {
        if(string.IsNullOrWhiteSpace(author)) return Ok(_context.Posts.ToList());
        var res = _context.Posts.Where(post => EF.Functions.ILike(post.AuthorName, author)).ToList();
        return Ok(res);
    }

    [HttpGet("{id}")]
    public ActionResult<Post> GetById(int id) {
        var res = _context.Posts.FirstOrDefault(post => post.Id == id);
        if(res == null) return NotFound();
        return Ok(res);
    }

    [HttpPost]
    public ActionResult<Post> PostQuote(Post post) {
        if(string.IsNullOrWhiteSpace(post.Content)) return BadRequest("Post doesn't have content.");
        if(string.IsNullOrWhiteSpace(post.AuthorName)) return BadRequest("Post is missing author.");
        post.CreatedAt = DateTimeOffset.UtcNow;
        _context.Posts.Add(post);
        _context.SaveChanges();
        return CreatedAtAction(nameof(GetById), new { id = post.Id}, post);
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
        if(string.IsNullOrWhiteSpace(updated.AuthorName)) return BadRequest("Post is missing author.");
        var res = _context.Posts.FirstOrDefault(post => post.Id == id);
        if(res == null) return NotFound();
        res.Content = updated.Content;
        res.AuthorName = updated.AuthorName;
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